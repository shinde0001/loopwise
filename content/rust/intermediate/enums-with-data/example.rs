enum Status {
    OnTime,
    Delayed(u32),
    Cancelled { reason: String },
}

impl Status {
    fn board_text(&self) -> String {
        match self {
            Status::OnTime => String::from("on time"),
            Status::Delayed(minutes) => format!("{} minutes late", minutes),
            Status::Cancelled { reason } => format!("cancelled: {}", reason),
        }
    }
}

fn main() {
    let today = vec![Status::OnTime, Status::Delayed(15), Status::Cancelled { reason: String::from("storm") }];
    for s in &today {
        println!("{}", s.board_text());
    }
}
