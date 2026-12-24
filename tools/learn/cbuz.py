# O'zbekcha Chatterbox (Abduqayum LoRA, merged) + ovoz klonlash
import torch, glob, os
from safetensors.torch import load_file
from chatterbox.tts import ChatterboxTTS, Conditionals
from chatterbox.models.t3 import T3
from chatterbox.models.t3.modules.t3_config import T3Config
from chatterbox.models.s3gen import S3Gen
from chatterbox.models.voice_encoder import VoiceEncoder
from chatterbox.models.tokenizers import EnTokenizer
BASE = glob.glob('/root/.cache/huggingface/hub/models--ResembleAI--chatterbox/snapshots/*/')[0]
U = '/home/claude/voices/uzcb/'
def load():
    ve = VoiceEncoder(); ve.load_state_dict(torch.load(BASE + 've.pt', map_location='cpu')); ve.eval()
    t3 = T3(T3Config.multilingual()); st = load_file(U + 't3_finetuned_merged.safetensors')
    miss, unexp = t3.load_state_dict(st, strict=False); assert not miss, miss[:5]; t3.eval()
    s3 = S3Gen(); s3.load_state_dict(torch.load(BASE + 's3gen.pt', map_location='cpu'), strict=False); s3.eval()
    tok = EnTokenizer(U + 'tokenizer.json')
    conds = Conditionals.load(BASE + 'conds.pt', map_location='cpu')
    return ChatterboxTTS(t3, s3, ve, tok, 'cpu', conds=conds)
