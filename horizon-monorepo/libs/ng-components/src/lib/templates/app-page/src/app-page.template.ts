import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ContextMenuComponent, SidebarComponent } from '../../../components/public-api';

@Component({
    selector: 'app-page',
    imports: [
        RouterOutlet,
        SidebarComponent,
        ContextMenuComponent
    ],
    templateUrl: './app-page.template.html',
    standalone: true
})
export class AppPageTemplate {

}
