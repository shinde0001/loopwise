fn report(name: &str, misses: [f64; 4]) {
    let mut plain = 0.0;
    let mut squared = 0.0;
    for miss in misses {
        plain += miss.abs();
        squared += miss * miss;
    }
    println!("{}: MAE {:.2}, RMSE {:.2}", name, plain / 4.0, (squared / 4.0).sqrt());
}

fn main() {
    report("four small misses", [1.0, -1.0, 1.0, -1.0]);
    report("one big miss     ", [0.0, 0.0, 0.0, 4.0]);
}
