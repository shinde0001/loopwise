enum Gangway {
    Raised,
    Lowered { passengers: u32 },
}

enum Action {
    Lower,
    Walk(u32),
    Raise,
}

fn step(gangway: &Gangway, action: Action) -> Result<Gangway, String> {
    match (gangway, action) {
        (Gangway::Raised, Action::Lower) => Ok(Gangway::Lowered { passengers: 0 }),
        (Gangway::Raised, Action::Walk(_)) => Err(String::from("the gangway is raised")),
        (Gangway::Raised, Action::Raise) => Err(String::from("already raised")),
        (Gangway::Lowered { passengers }, Action::Walk(n)) => Ok(Gangway::Lowered { passengers: passengers + n }),
        (Gangway::Lowered { .. }, Action::Lower) => Err(String::from("already lowered")),
        (Gangway::Lowered { .. }, Action::Raise) => Ok(Gangway::Raised),
    }
}

fn main() {
    let mut gangway = Gangway::Raised;
    let actions = vec![Action::Walk(3), Action::Lower, Action::Walk(3), Action::Raise, Action::Lower, Action::Walk(4)];
    for action in actions {
        match step(&gangway, action) {
            Ok(new_gangway) => gangway = new_gangway,
            Err(message) => println!("Refused: {}", message),
        }
    }
    match gangway {
        Gangway::Raised => println!("raised"),
        Gangway::Lowered { passengers } => println!("lowered, {} passed", passengers),
    }
}
