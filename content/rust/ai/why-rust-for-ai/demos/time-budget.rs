fn main() {
    let rates = [10, 40, 200, 1000];
    for rate in rates {
        let budget_ms = 1000.0 / rate as f64;
        println!("{} answers per second: {:.1} ms for each", rate, budget_ms);
    }
}
