fn main() {
    let fare = 1205;
    println!("{}.{:02}", fare / 100, fare % 100);
    println!("{}.{}", fare / 100, fare % 100);
}
