enum Status {
    Docked,
    Sailing,
    Repair,
}

fn can_board(status: &Status) -> bool {
    match status {
        Status::Docked => true,
        Status::Sailing => false,
    }
}

fn main() {
    println!("{}", can_board(&Status::Docked));
}
