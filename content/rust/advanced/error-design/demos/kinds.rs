#[derive(Debug)]
enum FerryError {
    MissingCapacity,
    TooBig(u32),
}

fn check(capacity: Option<u32>) -> Result<u32, FerryError> {
    match capacity {
        None => Err(FerryError::MissingCapacity),
        Some(n) if n > 500 => Err(FerryError::TooBig(n)),
        Some(n) => Ok(n),
    }
}

fn main() {
    let mut missing = 0;
    let mut too_big = 0;
    for capacity in [Some(120), None, Some(900), Some(1000), None, None] {
        match check(capacity) {
            Ok(_) => {}
            Err(FerryError::MissingCapacity) => missing += 1,
            Err(FerryError::TooBig(n)) => {
                too_big += 1;
                println!("{} is too big", n);
            }
        }
    }
    println!("missing {}, too big {}", missing, too_big);
}
