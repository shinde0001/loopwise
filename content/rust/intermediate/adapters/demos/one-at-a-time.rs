fn main() {
    let trips = vec![120, 45, 210];
    let cents: Vec<u32> = trips
        .iter()
        .copied()
        .filter(|p| {
            println!("filter looks at {}", p);
            *p > 100
        })
        .map(|p| {
            println!("map gets {}", p);
            p * 450
        })
        .collect();
    println!("{:?}", cents);
}
