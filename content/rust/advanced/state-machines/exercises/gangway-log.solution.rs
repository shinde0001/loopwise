use std::io;

enum Gangway {
    Raised,
    Lowered,
}

fn step(gangway: &Gangway, order: &str) -> Result<Gangway, String> {
    match (gangway, order) {
        (Gangway::Raised, "lower") => Ok(Gangway::Lowered),
        (Gangway::Lowered, "raise") => Ok(Gangway::Raised),
        (Gangway::Lowered, "lower") => Err(String::from("already lowered")),
        (Gangway::Raised, "raise") => Err(String::from("already raised")),
        _ => Err(String::from("unknown order")),
    }
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut gangway = Gangway::Raised;
    for _ in 0..count {
        let order = read_line();
        match step(&gangway, &order) {
            Ok(new_gangway) => {
                gangway = new_gangway;
                println!("Gangway {}", match gangway {
                    Gangway::Raised => "raised",
                    Gangway::Lowered => "lowered",
                });
            }
            Err(message) => println!("Refused: {}", message),
        }
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
