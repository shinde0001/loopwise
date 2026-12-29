use std::io::{self, BufRead};

fn keep_best(best: &mut Vec<(u32, u32)>, day: u32, tickets: u32) {
    best.push((day, tickets));
    best.sort_by_key(|&(day, tickets)| (std::cmp::Reverse(tickets), day));
    best.truncate(3);
}

fn main() {
    let mut best: Vec<(u32, u32)> = Vec::new();
    let mut day = 0;
    let mut total = 0;
    for line in io::stdin().lock().lines() {
        let line = line.unwrap();
        let parts: Vec<&str> = line.split(',').collect();
        let this_day: u32 = parts[0].trim().parse().unwrap();
        let tickets: u32 = parts[1].trim().parse().unwrap();
        if this_day != day {
            if day != 0 {
                keep_best(&mut best, day, total);
            }
            day = this_day;
            total = 0;
        }
        total += tickets;
    }
    if day != 0 {
        keep_best(&mut best, day, total);
    }
    for (place, (day, tickets)) in best.iter().enumerate() {
        println!("top {}: day {}, {} tickets", place + 1, day, tickets);
    }
}
