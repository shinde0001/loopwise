fn main() {
    let fares = vec![450, 250, 900];
    for i in vec![1, 5] {
        if let Some(f) = fares.get(i) {
            println!("Fare {}: {}", i, f);
        } else {
            println!("Fare {}: not in the table", i);
        }
    }
}
