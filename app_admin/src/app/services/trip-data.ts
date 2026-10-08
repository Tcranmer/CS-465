import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Trip } from '../models/trip';

@Injectable()
export class TripData {
    constructor(private http: HttpClient) {}
    url = 'http://localhost:3000/api/trips';

    getTrips(): Observable<Trip[]> {
        let url = this.url;

        return this.http.get<Trip[]>(url);
    }

    addTrip(formData: Trip): Observable<Trip> {
        return this.http.post<Trip>(this.url, formData);
    }

    getTrip(tripCode: string): Observable<Trip[]> {
        // console.log('TripData::getTrips');
        return this.http.get<Trip[]>(this.url + '/' + tripCode);
    }

    updateTrip(formData: Trip): Observable<Trip> {
        // console.log('TripData::addTrips');
        return this.http.put<Trip>(this.url + '/' + formData.code, formData);
    }
}