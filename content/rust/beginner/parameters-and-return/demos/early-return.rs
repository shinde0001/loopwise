fn main() {
    println!("Age 8: {} cents", ticket(8));
    println!("Age 30: {} cents", ticket(30));
}

fn ticket(age: u32) -> u32 {
    if age < 12 {
        return 250;
    }
    450
}
