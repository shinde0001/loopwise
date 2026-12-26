struct Stop {
    name: String,
    next: Option<Box<Stop>>,
}

fn add(name: &str, next: Option<Box<Stop>>) -> Option<Box<Stop>> {
    Some(Box::new(Stop { name: String::from(name), next }))
}

fn main() {
    let mut route = None;
    route = add("Old Mill", route);
    route = add("Ash Bay", route);
    route = add("North Pier", route);
    let mut current = &route;
    while let Some(stop) = current {
        println!("{}", stop.name);
        current = &stop.next;
    }
}
