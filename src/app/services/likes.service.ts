import { likes } from './likes';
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
