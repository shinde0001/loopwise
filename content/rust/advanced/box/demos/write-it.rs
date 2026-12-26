struct Stop {
    name: String,
    minutes: u32,
    next: Option<Box<Stop>>,
}

fn add(name: &str, minutes: u32, next: Option<Box<Stop>>) -> Option<Box<Stop>> {
    Some(Box::new(Stop { name: String::from(name), minutes, next }))
}

fn total(route: &Option<Box<Stop>>) -> u32 {
    match route {
        Some(stop) => {
            println!("{} {}", stop.name, stop.minutes);
            stop.minutes + total(&stop.next)
        }
        None => 0,
    }
}

fn main() {
    let mut route = None;
    route = add("Old Mill", 25, route);
    route = add("Ash Bay", 40, route);
    route = add("North Pier", 0, route);
    println!("{} minutes from end to end", total(&route));
}
