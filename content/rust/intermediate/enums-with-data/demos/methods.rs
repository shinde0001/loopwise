enum Status {
    OnTime,
    Delayed(u32),
    Cancelled(String),
}

impl Status {
    fn is_running(&self) -> bool {
        match self {
            Status::Cancelled(_) => false,
            _ => true,
        }
    }

    fn delay(&self) -> u32 {
        match self {
            Status::Delayed(minutes) => *minutes,
            _ => 0,
        }
    }
}

fn main() {
    let day = vec![Status::OnTime, Status::Delayed(15), Status::Cancelled(String::from("fog")), Status::Delayed(5)];
    let mut running = 0;
    let mut late = 0;
    for s in &day {
        if s.is_running() {
            running += 1;
        }
        late += s.delay();
        if let Status::Cancelled(reason) = s {
            println!("Cancelled: {}", reason);
        }
    }
    println!("Running: {} of {}, {} minutes late in all", running, day.len(), late);
}
