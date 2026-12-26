struct Crossing {
    ferry: String,
    hour: u32,
    people: u32,
}

fn main() {
    let list = vec![
        Crossing { ferry: String::from("Swan"), hour: 7, people: 130 },
        Crossing { ferry: String::from("Heron"), hour: 23, people: 4 },
        Crossing { ferry: String::from("Gull"), hour: 14, people: 0 },
    ];
    for c in &list {
        let Crossing { ferry, hour, .. } = c;
        print!("{} at {}: ", ferry, hour);
        match c {
            Crossing { people: 0, .. } => println!("empty, cancel it"),
            Crossing { hour: 6..=8, people, .. } if *people >= 100 => println!("rush hour, {} people", people),
            Crossing { hour: 22.., .. } => println!("night crossing"),
            _ => println!("normal"),
        }
    }
}
