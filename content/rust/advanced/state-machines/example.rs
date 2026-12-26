enum Status {
    Docked { port: String, boarded: u32 },
    Sailing { to: String, boarded: u32 },
}

enum Event {
    Board(u32),
    Depart(String),
    Arrive,
}

fn next(status: &Status, event: Event) -> Result<Status, String> {
    match (status, event) {
        (Status::Docked { port, boarded }, Event::Board(n)) => Ok(Status::Docked { port: port.clone(), boarded: boarded + n }),
        (Status::Docked { boarded, .. }, Event::Depart(to)) => {
            if *boarded == 0 {
                Err(String::from("nobody on board"))
            } else {
                Ok(Status::Sailing { to, boarded: *boarded })
            }
        }
        (Status::Docked { .. }, Event::Arrive) => Err(String::from("the ferry is not sailing")),
        (Status::Sailing { .. }, Event::Board(_)) => Err(String::from("cannot board while sailing")),
        (Status::Sailing { .. }, Event::Depart(_)) => Err(String::from("already sailing")),
        (Status::Sailing { to, .. }, Event::Arrive) => Ok(Status::Docked { port: to.clone(), boarded: 0 }),
    }
}

fn describe(status: &Status) -> String {
    match status {
        Status::Docked { port, boarded } => format!("docked at {} with {} on board", port, boarded),
        Status::Sailing { to, boarded } => format!("sailing to {} with {} on board", to, boarded),
    }
}

fn main() {
    let mut status = Status::Docked { port: String::from("North Pier"), boarded: 0 };
    let events = vec![Event::Depart(String::from("Ash Bay")), Event::Board(40), Event::Depart(String::from("Ash Bay")), Event::Board(5), Event::Arrive];
    for event in events {
        match next(&status, event) {
            Ok(new_status) => status = new_status,
            Err(message) => println!("Refused: {}", message),
        }
        println!("Now {}", describe(&status));
    }
}
