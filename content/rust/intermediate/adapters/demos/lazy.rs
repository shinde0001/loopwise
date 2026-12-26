fn main() {
    let trips = vec![120, 45];
    let chain = trips.iter().map(|p| {
        println!("map gets {}", p);
        p * 450
    });
    println!("The chain is ready.");
    let cents: Vec<u32> = chain.collect();
    println!("{:?}", cents);
}
