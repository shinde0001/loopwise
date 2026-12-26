mod fares {
    fn base() -> u32 {
        400
    }

    pub fn adult() -> u32 {
        base() + 50
    }

    pub mod night {
        pub fn adult() -> u32 {
            super::adult() + super::base() / 4
        }
    }
}

fn main() {
    println!("Day: {}", fares::adult());
    println!("Night: {}", fares::night::adult());
}
