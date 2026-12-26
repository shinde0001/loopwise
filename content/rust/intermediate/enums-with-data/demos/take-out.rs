enum Status {
    OnTime,
    Delayed(u32),
    Moved { to: String, minutes: u32 },
}

fn main() {
    let now = Status::Moved { to: String::from("Old Mill"), minutes: 40 };
    match now {
        Status::OnTime => println!("Leaves as planned"),
        Status::Delayed(m) => println!("Leaves {} minutes late", m),
        Status::Moved { to, minutes } => println!("Leaves from {} in {} minutes", to, minutes),
    }
    let later = Status::Delayed(5);
    if let Status::Delayed(m) = later {
        println!("Only {} minutes", m);
    }
    let first = Status::OnTime;
    if let Status::OnTime = first {
        println!("First crossing on time");
    }
}
