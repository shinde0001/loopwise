fn main() {
    let morning = vec![450, 250, 900];
    let evening = vec![250, 250];
    println!("Morning: {}", total(&morning));
    println!("Evening: {}", total(&evening));
}

fn total(fares: &Vec<u32>) -> u32 {
    let mut sum = 0;
    for fare in fares {
        sum += *fare;
    }
    sum
}
