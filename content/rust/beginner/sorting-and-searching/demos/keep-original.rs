fn main() {
    let sold = vec![450, 250, 900, 300];
    let mut sorted = sold.clone();
    sorted.sort();
    println!("In order of sale: {:?}", sold);
    println!("Sorted:           {:?}", sorted);
}
