use std::io;

enum Voyage {
    Boarding(u32),
    Closed,
    Sailing,
    Arrived,
}

fn name(voyage: &Voyage) -> &'static str {
    match voyage {
        Voyage::Boarding(_) => "boarding",
        Voyage::Closed => "closed",
        Voyage::Sailing => "sailing",
        Voyage::Arrived => "arrived",
    }
}

fn step(voyage: &Voyage, order: &str) -> Result<Voyage, String> {
    let parts: Vec<&str> = order.split(',').collect();
    let refuse = |what: &str| Err(format!("cannot {} while {}", what, name(voyage)));
    match (voyage, parts[0], parts.len()) {
        (Voyage::Arrived, _, _) => Err(String::from("voyage is over")),
        (Voyage::Boarding(k), "board", 2) => match parts[1].parse::<u32>() {
            Ok(n) => Ok(Voyage::Boarding(k + n)),
            Err(_) => Err(String::from("bad number")),
        },
        (Voyage::Boarding(0), "close", 1) => Err(String::from("nobody on board")),
        (Voyage::Boarding(_), "close", 1) => Ok(Voyage::Closed),
        (Voyage::Closed, "depart", 1) => Ok(Voyage::Sailing),
        (Voyage::Sailing, "arrive", 1) => Ok(Voyage::Arrived),
        (_, "board", 2) => refuse("board"),
        (_, "close", 1) => refuse("close"),
        (_, "depart", 1) => refuse("depart"),
        (_, "arrive", 1) => refuse("arrive"),
        _ => Err(String::from("unknown order")),
    }
}

fn main() {
    let count: usize = read_line().parse().unwrap();
    let mut voyage = Voyage::Boarding(0);
    for _ in 0..count {
        let order = read_line();
        match step(&voyage, &order) {
            Ok(new_voyage) => {
                voyage = new_voyage;
                println!("State: {}", name(&voyage));
            }
            Err(message) => println!("Refused: {}", message),
        }
    }
    println!("Final: {}", name(&voyage));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
