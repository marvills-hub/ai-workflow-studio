import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chat.service';

@Component({
  selector: 'app-workflow-studio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './workflow-studio.component.html',
  styleUrl: './workflow-studio.component.css',
})
export class WorkflowStudioComponent {
  workflows = ['Construction Assistant', 'Resume Analyzer', 'Task Planner'];

  selectedWorkflow = this.workflows[0];

  prompt = '';
  response = '';
  loading = false;

  constructor(private chatService: ChatService) {}

  selectWorkflow(workflow: string) {
    this.selectedWorkflow = workflow;
    this.response = '';
  }

  generate() {
    if (!this.prompt.trim()) return;

    this.loading = true;
    this.response = '';

    this.chatService.sendMessage(this.prompt).subscribe({
      next: (res) => {
        this.response = `
🧠 Planner: ${res.workflow.planner}
🏗 Estimator: ${res.workflow.estimator}
🔍 Reviewer: ${res.workflow.reviewer}

---

${res.response}
        `;

        this.loading = false;
      },

      error: (err) => {
        console.error(err);
        this.loading = false;
        this.response = '❌ Failed to generate workflow.';
      },
    });
  }
}
