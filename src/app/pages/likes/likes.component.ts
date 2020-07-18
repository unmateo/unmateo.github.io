import { Like } from './../../models/like.model';
import { LikesService } from './../../services/likes.service';
import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-likes',
    templateUrl: './likes.component.html',
    styleUrls: ['./likes.component.scss']
})
export class LikesComponent implements OnInit {

    likes: Like[] = [];

    constructor(private service: LikesService) { 
    }

    ngOnInit() {
        this.likes = this.service.getLikes();
    }

}
