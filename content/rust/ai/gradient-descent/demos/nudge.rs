const X: [f32; 4] = [1.0, 2.0, 3.0, 4.0];
const Y: [f32; 4] = [3.0, 5.0, 7.0, 9.0];

fn loss_of(weight: f32, bias: f32) -> f32 {
    let mut sum = 0.0;
    for i in 0..X.len() {
        let miss = weight * X[i] + bias - Y[i];
        sum += miss * miss;
    }
    sum / 4.0
}

fn main() {
    let nudge = 0.01;
    let here = loss_of(0.0, 0.0);
    let weight_up = loss_of(nudge, 0.0);
    let bias_up = loss_of(0.0, nudge);
    println!("loss here:            {:.2}", here);
    println!("weight up a little:   {:.2}", weight_up);
    println!("bias up a little:     {:.2}", bias_up);
    println!("slope for the weight: {:.1}", (weight_up - here) / nudge);
    println!("slope for the bias:   {:.1}", (bias_up - here) / nudge);
}
