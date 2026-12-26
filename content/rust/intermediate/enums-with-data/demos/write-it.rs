enum Status {
    OnTime,
    Cancelled,
}

fn main() {
    for next in vec![Status::OnTime, Status::Cancelled] {
        match next {
            Status::OnTime => println!("Wren: on time"),
            Status::Cancelled => println!("Wren: cancelled"),
        }
    }
}
