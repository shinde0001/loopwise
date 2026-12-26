trait Source {
    type Record;
    fn read(&self, text: &str) -> Option<Self::Record>;
}

struct Seats;

impl Source for Seats {
    type Record = (String, u32);

    fn read(&self, text: &str) -> Option<(String, u32)> {
        let (boat, seats) = text.split_once(':')?;
        Some((String::from(boat), seats.trim().parse().ok()?))
    }
}

fn main() {
    println!("{:?}", Seats.read("Heron: 80"));
    println!("{:?}", Seats.read("Heron 80"));
}
