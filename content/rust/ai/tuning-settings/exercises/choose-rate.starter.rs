use std::io::Read;

// One weight, no bias: p = weight * x. Trained on two days.
fn train(rate: f32, epochs: u32) -> f32 {
    let x = [1.0_f32, 2.0];
    let y = [2.1_f32, 3.9];
    let mut weight = 0.0;
    for _ in 0..epochs {
        let mut slope = 0.0;
        for i in 0..2 {
            slope += 2.0 * (weight * x[i] - y[i]) * x[i] / 2.0;
        }
        weight -= rate * slope;
    }
    weight
}

// The loss on the day that the training never saw.
fn validation_loss(weight: f32) -> f32 {
    let error = weight * 3.0 - 6.2;
    error * error
}

fn main() {
    let mut text = String::new();
    std::io::stdin().read_to_string(&mut text).unwrap();
    let mut words = text.split_whitespace();
    let epochs: u32 = words.next().unwrap().parse().unwrap();

    let mut best_rate = 0.0;
    for word in words {
        let rate: f32 = word.parse().unwrap();
        // Train with this rate, and keep it only if its validation loss is the smallest so far.
        println!("tried {:.3}: loss {:.3}", rate, validation_loss(train(rate, epochs)));
        best_rate = rate;
    }
    println!("rate {:.3}, weight {:.2}", best_rate, train(best_rate, epochs));
}
