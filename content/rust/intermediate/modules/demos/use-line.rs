mod fares {
    pub mod night {
        pub fn surcharge() -> u32 {
            100
        }
    }
}

use fares::night;
use fares::night::surcharge;

fn main() {
    println!("{}", fares::night::surcharge());
    println!("{}", night::surcharge());
    println!("{}", surcharge());
}
