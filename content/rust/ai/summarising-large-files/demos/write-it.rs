fn main() {
    let lines = [
        "1,Ash Bay,3", "1,Old Mill,2", "1,Reed Point,4",
        "2,Ash Bay,1", "2,Old Mill,6",
        "3,Stonehaven,5", "3,Ash Bay,5", "3,Old Mill,2",
    ];
    let mut day = 0;
    let mut total = 0;
    for line in lines {
        let parts: Vec<&str> = line.split(',').collect();
        let this_day: u32 = parts[0].parse().unwrap();
        let tickets: u32 = parts[2].parse().unwrap();
        if this_day != day {
            if day != 0 {
                println!("day {}: {} tickets", day, total);
            }
            day = this_day;
            total = 0;
        }
        total += tickets;
    }
    println!("day {}: {} tickets", day, total);
}
