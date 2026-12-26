enum Status {
    OnTime,
    Delayed(u32),
}

fn main() {
    let board = vec![Status::OnTime, Status::Delayed(20), Status::Delayed(50)];
    for i in vec![0, 2, 7] {
        match board.get(i) {
            Some(Status::OnTime) => println!("{}: on time", i),
            Some(Status::Delayed(m)) if *m > 30 => println!("{}: very late ({})", i, m),
            Some(Status::Delayed(m)) => println!("{}: late ({})", i, m),
            None => println!("{}: no such crossing", i),
        }
    }
}
