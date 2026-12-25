fn main() {
    let passengers = 40;
    add_group(passengers);
    println!("In main: {}", passengers);
}

fn add_group(mut count: u32) {
    count += 12;
    println!("In the function: {}", count);
}
