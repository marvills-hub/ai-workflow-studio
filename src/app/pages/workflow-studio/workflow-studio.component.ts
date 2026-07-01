import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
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
  response = '...';

  constructor(private chatService: ChatService) {}

  selectWorkflow(workflow: string) {
    this.selectedWorkflow = workflow;
  }

  generate() {
    // this.response = `Pretend this is the AI response for:\n\n${this.prompt}`;
    // this.chatService.sendMessage(this.prompt).subscribe((response) => {
    //   console.log(response);
    // });
    this.chatService.sendMessage(this.prompt).subscribe({
      next: (res: any) => {
        this.response = res.response;
      },
      error: (err) => {
        console.error(err);
      },
    });

    // this.chatService.sendMessage(this.prompt).subscribe({
    //   next: (res) => {
    //     this.response = res.response;
    //   },
    //   error: (err) => {
    //     console.error(err);
    //   },
    // });
  }
}
