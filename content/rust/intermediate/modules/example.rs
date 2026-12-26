mod boats {
    pub struct Ferry {
        pub name: String,
        seats: u32,
    }

    impl Ferry {
        pub fn new(name: &str, seats: u32) -> Option<Ferry> {
            if seats == 0 {
                return None;
            }
            Some(Ferry { name: String::from(name), seats })
        }

        pub fn seats(&self) -> u32 {
            self.seats
        }
    }
}

use boats::Ferry;

fn main() {
    let swan = Ferry::new("Swan", 120).unwrap();
    println!("{}: {} seats", swan.name, swan.seats());
    println!("Zero seats allowed: {}", Ferry::new("Ghost", 0).is_some());
}
