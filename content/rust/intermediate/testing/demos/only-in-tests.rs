fn fare(age: u32) -> u32 {
    if age <= 16 { 250 } else { 450 }
}

fn group_fare(ages: &[u32]) -> u32 {
    ages.iter().map(|a| fare(*a)).sum()
}

fn main() {
    println!("Age 30 pays {} cents", fare(30));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn family() {
        assert_eq!(group_fare(&[40, 38, 9]), 1150);
    }
}
