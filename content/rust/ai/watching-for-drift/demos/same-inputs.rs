fn predict(x: f32) -> f32 {
    2.0 * x + 1.0
}

fn report(name: &str, x: &[f32], y: &[f32]) {
    let n = x.len() as f32;
    let mut inputs = 0.0;
    let mut wrong = 0.0;
    for (x, y) in x.iter().zip(y) {
        inputs += x / n;
        wrong += (predict(*x) - y).abs() / n;
    }
    println!("{} mean input {:.1}, mean mistake {:.1}", name, inputs, wrong);
}

fn main() {
    let x = [1.0, 2.0, 3.0, 4.0];
    let then = [3.0, 5.0, 7.0, 9.0];
    let now = [2.0, 3.0, 4.0, 5.0];
    report("spring:", &x, &then);
    report("autumn:", &x, &now);
}
