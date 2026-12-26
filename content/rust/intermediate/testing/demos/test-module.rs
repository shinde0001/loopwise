fn fare(age: u32) -> u32 {
    if age <= 16 { 250 } else { 450 }
}

fn main() {
    println!("Age 30 pays {} cents", fare(30));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn sixteen_pays_child_fare() {
        assert_eq!(fare(16), 250);
    }

    #[test]
    fn seventeen_pays_adult_fare() {
        assert_eq!(fare(17), 450);
    }
}
