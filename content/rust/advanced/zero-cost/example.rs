struct Trip {
    ferry: &'static str,
    passengers: u32,
    minutes_late: u32,
}

fn main() {
    let trips = [
        Trip { ferry: "Heron", passengers: 120, minutes_late: 15 },
        Trip { ferry: "Swan", passengers: 80, minutes_late: 0 },
        Trip { ferry: "Wren", passengers: 200, minutes_late: 40 },
        Trip { ferry: "Egret", passengers: 60, minutes_late: 5 },
    ];

    let late: Vec<&str> = trips
        .iter()
        .filter(|t| t.minutes_late >= 15)
        .map(|t| t.ferry)
        .collect();

    let total: u32 = trips.iter().map(|t| t.passengers).sum();
    let busiest = trips.iter().max_by_key(|t| t.passengers).unwrap();
    let all_on_time = trips.iter().all(|t| t.minutes_late < 60);

    println!("late: {:?}", late);
    println!("passengers: {}", total);
    println!("busiest: {}", busiest.ferry);
    println!("nobody an hour late: {}", all_on_time);
}
