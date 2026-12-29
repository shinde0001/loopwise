struct Lcg {
    seed: u32,
}

impl Lcg {
    fn next(&mut self) -> f32 {
        self.seed = self.seed.wrapping_mul(1103515245).wrapping_add(12345);
        ((self.seed >> 16) & 0x7fff) as f32 / 32768.0 - 0.5
    }
}

// A "model" that only throws a coin. The label does not matter: it is right half of the time.
fn right_answers(rng: &mut Lcg, slips: u32) -> u32 {
    let mut right = 0;
    for _ in 0..slips {
        if rng.next() > 0.0 {
            right += 1;
        }
    }
    right
}

fn main() {
    let mut rng = Lcg { seed: 1 };
    let mut best = 0;
    for _model in 0..200 {
        let right = right_answers(&mut rng, 20);
        if right > best {
            best = right;
        }
    }
    println!("best of 200 guessers: {} of 20", best);
    println!("the same guesser on new slips: {} of 2000", right_answers(&mut rng, 2000));
}
