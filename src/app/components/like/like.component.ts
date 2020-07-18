import { Like } from './../../models/like.model';
import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-like',
    templateUrl: './like.component.html',
    styleUrls: ['./like.component.scss']
})
export class LikeComponent {

    @Input() like: Like;

}
