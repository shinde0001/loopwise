struct Sale {
    port: String,
    tickets: u32,
}

fn tickets_of(s: &Sale) -> u32 {
    s.tickets
}

fn main() {
    let mut day = vec![
        Sale { port: String::from("Reed Point"), tickets: 31 },
        Sale { port: String::from("Ash Bay"), tickets: 40 },
        Sale { port: String::from("Old Mill"), tickets: 12 },
    ];
    day.sort_by_key(tickets_of);
    for s in &day {
        println!("{} {}", s.tickets, s.port);
    }
}
