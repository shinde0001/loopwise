// file: main.rs
mod fares;

fn main() {
    println!("{}", fares::adult());
}
// file: fares.rs
mod fares {
    pub fn adult() -> u32 {
        450
    }
}
