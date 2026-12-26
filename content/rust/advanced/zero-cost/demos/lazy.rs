fn main() {
    let fares = [80, 120, 60, 200];
    let _lazy = fares.iter().map(|f| {
        println!("looking at {}", f);
        f / 2
    });
    println!("the chain is built");
}
