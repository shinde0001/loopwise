enum Status {
    OnTime,
    Delayed(u32),
}

struct Crossing {
    ferry: String,
    hour: u32,
    status: Status,
}

fn main() {
    let list = vec![
        Crossing { ferry: String::from("Swan"), hour: 9, status: Status::OnTime },
        Crossing { ferry: String::from("Heron"), hour: 10, status: Status::Delayed(20) },
    ];
    for c in &list {
        match &c.status {
            Status::OnTime => println!("{} {}:00 on time", c.ferry, c.hour),
            Status::Delayed(m) => println!("{} {}:00 plus {} minutes", c.ferry, c.hour, m),
        }
    }
}
