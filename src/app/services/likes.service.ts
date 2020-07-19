import { likes } from './../../assets/likes/likes';
import { Like } from './../models/like.model';
import { Injectable } from '@angular/core';


@Injectable({
    providedIn: 'root'
})
export class LikesService {

    getLikes(): Like[] {
        return likes
    }
}
