struct Ferry {
    name: String,
    seats: u32,
}

impl Ferry {
    fn new(name: &str, seats: u32) -> Self {
        Self { name: String::from(name), seats }
    }

    fn small(name: &str) -> Self {
        Self::new(name, 40)
    }

    fn large(name: &str) -> Self {
        Self::new(name, 200)
    }
}

fn main() {
    let fleet = vec![Ferry::small("Gull"), Ferry::large("Swan"), Ferry::new("Heron", 55)];
    for f in &fleet {
        println!("{}: {}", f.name, f.seats);
    }
}
