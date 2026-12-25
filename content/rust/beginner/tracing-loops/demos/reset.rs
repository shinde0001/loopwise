fn main() {
    for crossing in 1..=4 {
        let mut total = 0;
        total += crossing * 30;
        println!("after crossing {}: {}", crossing, total);
    }
}
