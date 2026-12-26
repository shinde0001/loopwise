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

fn main() {
    let swan = boats::Ferry::new("Swan", 120).unwrap();
    println!("{} {}", swan.name, swan.seats());
    let ghost = boats::Ferry { name: String::from("Ghost"), seats: 0 };
    println!("{}", ghost.name);
}
