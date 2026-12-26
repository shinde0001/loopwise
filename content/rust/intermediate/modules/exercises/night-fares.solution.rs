use std::io;

mod fares {
    fn base() -> u32 {
        400
    }

    pub fn adult() -> u32 {
        base() + 50
    }

    pub fn child() -> u32 {
        base() / 2
    }

    pub mod night {
        fn surcharge() -> u32 {
            super::base() / 4
        }

        pub fn adult() -> u32 {
            super::adult() + surcharge()
        }

        pub fn child() -> u32 {
            super::child() + surcharge()
        }
    }
}

fn main() {
    let time = read_line();
    let kind = read_line();
    let fare = if time == "day" && kind == "adult" {
        Some(fares::adult())
    } else if time == "day" && kind == "child" {
        Some(fares::child())
    } else if time == "night" && kind == "adult" {
        Some(fares::night::adult())
    } else if time == "night" && kind == "child" {
        Some(fares::night::child())
    } else {
        None
    };
    match fare {
        Some(cents) => println!("{} {}: {} cents", time, kind, cents),
        None => println!("No fare for {} {}", time, kind),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
