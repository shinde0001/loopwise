use std::io;

fn main() {
    let numbers: Vec<f32> = read_line().split_whitespace().map(|w| w.parse().unwrap()).collect();
    let (weight, bias) = (numbers[0], numbers[1]);
    let nudge = 0.01;

    // The slope is the change of the loss when the weight goes up by the nudge,
    // divided by the nudge. This line does not divide yet.
    let slope = loss_of(weight + nudge, bias) - loss_of(weight, bias);
    println!("slope {:.1}", slope);
    if slope < 0.0 {
        println!("turn up");
    } else {
        println!("turn down");
    }
}

fn loss_of(weight: f32, bias: f32) -> f32 {
    let x = [1.0_f32, 2.0, 3.0, 4.0];
    let y = [3.0_f32, 5.0, 7.0, 9.0];
    let mut sum = 0.0;
    for i in 0..x.len() {
        let miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    sum / 4.0
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
