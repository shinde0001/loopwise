const WORDS: [&str; 4] = ["the", "river", "savings", "bank"];
const THE: usize = 0;
const RIVER: usize = 1;
const SAVINGS: usize = 2;
const BANK: usize = 3;
const LISTS: [[f32; 2]; 4] = [[0.0, 0.0], [2.0, 0.0], [0.0, 2.0], [1.0, 1.0]];
const NEXT_WORDS: [&str; 3] = ["flooded", "opened", "is"];
const OUT: [[f32; 2]; 3] = [[2.0, 0.0], [0.0, 2.0], [0.8, 0.8]];

fn score(a: &[f32; 2], b: &[f32; 2]) -> f32 {
    a.iter().zip(b).map(|(x, y)| x * y).sum()
}

fn to_shares(values: &mut [f32]) {
    let mut total = 0.0;
    for v in values.iter_mut() {
        *v = v.exp();
        total += *v;
    }
    for v in values.iter_mut() {
        *v /= total;
    }
}

fn main() {
    let texts = [[THE, RIVER, BANK], [THE, SAVINGS, BANK]];
    for text in texts {
        let mut share: Vec<f32> = text.iter().map(|&t| score(&LISTS[text[2]], &LISTS[t])).collect();
        to_shares(&mut share);

        let mut mix = [0.0_f32; 2];
        for (i, &token) in text.iter().enumerate() {
            for k in 0..2 {
                mix[k] += share[i] * LISTS[token][k];
            }
        }
        println!("{} {} {}: water {:.2}, money {:.2}", WORDS[text[0]], WORDS[text[1]], WORDS[text[2]], mix[0], mix[1]);

        let mut chance: Vec<f32> = OUT.iter().map(|row| score(&mix, row)).collect();
        to_shares(&mut chance);
        for (j, c) in chance.iter().enumerate() {
            println!("   {:<8} {:.2}", NEXT_WORDS[j], c);
        }
    }
}
