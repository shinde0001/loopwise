mod freight {
    pub fn total(weights: &[u32]) -> u32 {
        let weight: u32 = weights.iter().sum();
        weight + handling()
    }

    fn handling() -> u32 {
        100
    }
}

fn main() {
    println!("{}", freight::total(&[300]));
    println!("{}", freight::handling());
}
