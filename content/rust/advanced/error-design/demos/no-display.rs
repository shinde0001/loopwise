#[derive(Debug)]
enum FerryError {
    MissingCapacity,
}

fn main() {
    let error = FerryError::MissingCapacity;
    println!("Refused: {}", error);
}
