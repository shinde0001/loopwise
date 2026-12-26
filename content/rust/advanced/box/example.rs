struct Stop {
    name: String,
    next: Option<Box<Stop>>,
}

fn main() {
    let route = Stop {
        name: String::from("North Pier"),
        next: Some(Box::new(Stop {
            name: String::from("Ash Bay"),
            next: Some(Box::new(Stop {
                name: String::from("Old Mill"),
                next: None,
            })),
        })),
    };
    let mut current = Some(&route);
    while let Some(stop) = current {
        println!("{}", stop.name);
        current = stop.next.as_deref();
    }
}
