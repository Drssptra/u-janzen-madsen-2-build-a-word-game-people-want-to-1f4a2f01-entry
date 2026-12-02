// The word list for Chainlink: common English words, 3 to 8 letters, all lower case.
// A word is playable when it is in this list, starts with the chain's required letter,
// is at least 3 letters long and has not been used yet this game. The list is deliberately
// broad so every letter has plenty of answers and a chain rarely dead-ends.
const WORD_LIST = [
  // A
  'able', 'about', 'above', 'actor', 'acute', 'adapt', 'admit', 'adopt', 'adult', 'after',
  'again', 'agent', 'agile', 'agree', 'ahead', 'alarm', 'album', 'alert', 'alike', 'alive',
  'alley', 'allow', 'alone', 'alpha', 'altar', 'amber', 'amend', 'among', 'ample', 'anchor',
  'anger', 'angle', 'angry', 'animal', 'ankle', 'answer', 'ant', 'ape', 'apple', 'april',
  'arch', 'area', 'arena', 'arm', 'army', 'art', 'ash', 'ask', 'atlas', 'atom',
  // B
  'baby', 'back', 'badge', 'bag', 'bake', 'ball', 'band', 'bank', 'bar', 'bare',
  'bark', 'barn', 'base', 'bath', 'battle', 'bay', 'beach', 'beam', 'bean', 'bear',
  'beard', 'beast', 'beat', 'beauty', 'bed', 'bee', 'beef', 'beer', 'before', 'beg',
  'begin', 'behave', 'behind', 'bell', 'belt', 'bench', 'bend', 'berry', 'best', 'bet',
  'better', 'beyond', 'big', 'bike', 'bill', 'bird', 'birth', 'bit', 'bite',
  'black', 'blade', 'blame', 'blank', 'blast', 'blend', 'bless', 'blind', 'block', 'blood',
  'bloom', 'blue', 'board', 'boat', 'body', 'boil', 'bold', 'bolt', 'bomb', 'bond',
  'bone', 'book', 'boost', 'boot', 'border', 'born', 'borrow', 'boss', 'both', 'bottle',
  'bottom', 'bowl', 'box', 'boy', 'brain', 'branch', 'brave', 'bread', 'break', 'breath',
  'breeze', 'brick', 'bridge', 'brief', 'bright', 'bring', 'broad', 'broke', 'bronze', 'brook',
  'brother', 'brown', 'brush', 'bubble', 'bucket', 'budget', 'bug', 'build', 'bulb', 'bulk',
  'bull', 'bump', 'bunch', 'burn', 'burst', 'bury', 'bus', 'bush', 'busy', 'butter',
  'button', 'buy',
  // C
  'cabin', 'cable', 'cake', 'calm', 'camera', 'camp', 'can', 'canal', 'candle', 'candy',
  'cap', 'capital', 'captain', 'car', 'card', 'care', 'careful', 'carpet', 'carry', 'cart',
  'case', 'cash', 'cast', 'castle', 'cat', 'catch', 'cattle', 'cause', 'cave', 'ceiling',
  'celebrate', 'cell', 'cent', 'center', 'century', 'cereal', 'certain', 'chain', 'chair', 'chalk',
  'chance', 'change', 'channel', 'charge', 'charm', 'chart', 'chase', 'cheap', 'check', 'cheese',
  'cherry', 'chest', 'chicken', 'chief', 'child', 'chill', 'chip', 'choice', 'choose', 'chop',
  'church', 'circle', 'citizen', 'city', 'civil', 'claim', 'clap', 'class', 'claw', 'clay',
  'clean', 'clear', 'clerk', 'clever', 'click', 'cliff', 'climb', 'clock', 'close', 'cloth',
  'cloud', 'club', 'coach', 'coal', 'coast', 'coat', 'code', 'coffee', 'coin', 'cold',
  'collar', 'collect', 'college', 'color', 'column', 'comb', 'come', 'comfort', 'comic', 'common',
  'company', 'compare', 'compass', 'complete', 'computer', 'concert', 'cook', 'cool', 'copper', 'copy',
  'cord', 'core', 'corn', 'corner', 'correct', 'cost', 'cotton', 'couch', 'could', 'count',
  'country', 'couple', 'courage', 'course', 'court', 'cousin', 'cover', 'cow', 'crack', 'craft',
  'crane', 'crash', 'crazy', 'cream', 'create', 'credit', 'creek', 'crew', 'crime', 'crisis',
  'crisp', 'critic', 'crop', 'cross', 'crowd', 'crown', 'cruel', 'crush', 'cry', 'culture',
  'cup', 'cure', 'curious', 'current', 'curtain', 'curve', 'custom', 'cut', 'cycle',
  // D
  'dad', 'daily', 'dairy', 'damage', 'dance', 'danger', 'dark', 'date', 'daughter', 'dawn',
  'day', 'dead', 'deal', 'dear', 'death', 'debate', 'debt', 'decade', 'decide', 'deep',
  'deer', 'defeat', 'defend', 'degree', 'delay', 'deliver', 'demand', 'den', 'dense', 'dentist',
  'deny', 'depend', 'deposit', 'describe', 'desert', 'design', 'desk', 'despite', 'detail', 'detect',
  'develop', 'device', 'devil', 'diagram', 'dial', 'diamond', 'diary', 'dice', 'die', 'diet',
  'differ', 'difficult', 'dig', 'digital', 'dinner', 'direct', 'dirt', 'dirty', 'discover', 'discuss',
  'dish', 'dismiss', 'display', 'distance', 'dive', 'divide', 'do', 'doctor', 'dog', 'doll',
  'dollar', 'domain', 'donkey', 'door', 'dot', 'double', 'doubt', 'dove', 'down', 'dozen',
  'draft', 'drag', 'dragon', 'drain', 'drama', 'draw', 'dream', 'dress', 'drift', 'drink',
  'drive', 'driver', 'drop', 'drum', 'dry', 'duck', 'due', 'dull', 'dust', 'duty',
  // E
  'each', 'eager', 'eagle', 'ear', 'early', 'earn', 'earth', 'ease', 'east', 'easy',
  'eat', 'echo', 'edge', 'edit', 'educate', 'effect', 'effort', 'egg', 'eggplant', 'eight',
  'either', 'elbow', 'elder', 'elect', 'elegant', 'element', 'elephant', 'elevator', 'elite', 'elk',
  'else', 'email', 'embark', 'ember', 'emerge', 'emotion', 'employ', 'empty', 'enable', 'end',
  'enemy', 'energy', 'engage', 'engine', 'english', 'enjoy', 'enough', 'enter', 'entire', 'entry',
  'envelope', 'envy', 'equal', 'equip', 'era', 'erase', 'error', 'escape', 'essay', 'estate',
  'estimate', 'even', 'evening', 'event', 'every', 'evidence', 'evil', 'exact', 'exam', 'example',
  'exceed', 'except', 'exchange', 'excite', 'excuse', 'exercise', 'exhaust', 'exhibit', 'exist', 'exit',
  'expand', 'expect', 'expense', 'expert', 'explain', 'explode', 'explore', 'export', 'expose', 'express',
  'extend', 'extra', 'eye',
  // F
  'face', 'fact', 'factory', 'fade', 'fail', 'fair', 'faith', 'fall', 'false', 'fame',
  'family', 'famous', 'fan', 'fancy', 'far', 'farm', 'fashion', 'fast', 'fat', 'fate',
  'father', 'fault', 'favor', 'fear', 'feast', 'feather', 'feature', 'february', 'fee', 'feed',
  'feel', 'fellow', 'fence', 'festival', 'fetch', 'fever', 'few', 'fiber', 'fiction', 'field',
  'fierce', 'fifteen', 'fifth', 'fifty', 'fight', 'figure', 'file', 'fill', 'film', 'final',
  'finance', 'find', 'fine', 'finger', 'finish', 'fire', 'firm', 'first', 'fish', 'fit',
  'five', 'fix', 'flag', 'flame', 'flash', 'flat', 'flavor', 'flee', 'fleet', 'flesh',
  'flight', 'float', 'flood', 'floor', 'flour', 'flow', 'flower', 'fluent', 'fluid', 'fly',
  'focus', 'fog', 'fold', 'folk', 'follow', 'food', 'fool', 'foot', 'for', 'force',
  'forest', 'forget', 'fork', 'form', 'formal', 'former', 'fortune', 'forward', 'found', 'four',
  'fox', 'frame', 'free', 'freedom', 'freeze', 'fresh', 'friend', 'frog', 'from', 'front',
  'frost', 'fruit', 'fuel', 'full', 'fun', 'fund', 'funny', 'future',
  // G
  'gain', 'galaxy', 'gallery', 'game', 'gap', 'garage', 'garden', 'garlic', 'gas', 'gate',
  'gather', 'gay', 'gear', 'gem', 'general', 'genius', 'gentle', 'genuine', 'gesture', 'get',
  'ghost', 'giant', 'gift', 'girl', 'give', 'glad', 'glass', 'gleam', 'glide', 'globe',
  'gloom', 'glory', 'glove', 'glow', 'glue', 'goal', 'goat', 'god', 'gold', 'golf',
  'good', 'goose', 'gorgeous', 'gossip', 'govern', 'grab', 'grace', 'grade', 'grain', 'grand',
  'grant', 'grape', 'graph', 'grasp', 'grass', 'grateful', 'grave', 'gray', 'great', 'greed',
  'green', 'greet', 'grey', 'grid', 'grief', 'grill', 'grin', 'grip', 'grocery', 'ground',
  'group', 'grow', 'growth', 'guard', 'guess', 'guest', 'guide', 'guilt', 'guitar', 'gun',
  'guy',
  // H
  'habit', 'hair', 'half', 'hall', 'hand', 'handle', 'hang', 'happen', 'happy', 'hard',
  'harm', 'harvest', 'hat', 'hate', 'have', 'hawk', 'hazard', 'head', 'health', 'healthy',
  'hear', 'heart', 'heat', 'heavy', 'hedge', 'height', 'hello', 'helmet', 'help', 'hen',
  'herb', 'here', 'hero', 'hers', 'hide', 'high', 'hill', 'hint', 'hip', 'hire',
  'history', 'hit', 'hobby', 'hold', 'hole', 'holiday', 'hollow', 'holy', 'home', 'honest',
  'honey', 'honor', 'hook', 'hope', 'horizon', 'horn', 'horse', 'hospital', 'host', 'hotel',
  'hour', 'house', 'how', 'however', 'huge', 'human', 'humble', 'humor', 'hundred', 'hunt',
  'hurry', 'hurt', 'husband', 'hut',
  // I
  'ice', 'icon', 'idea', 'ideal', 'identify', 'idle', 'if', 'ignore', 'ill', 'image',
  'imagine', 'impact', 'improve', 'in', 'inch', 'incident', 'include', 'income', 'indeed', 'index',
  'indoor', 'industry', 'infant', 'infect', 'inform', 'initial', 'injury', 'ink', 'inner', 'input',
  'insect', 'inside', 'insight', 'inspire', 'install', 'instead', 'instrument', 'insult', 'intend', 'intense',
  'interest', 'into', 'invent', 'invest', 'invite', 'involve', 'iron', 'island', 'issue', 'it',
  'item', 'itself', 'ivory',
  // J
  'jacket', 'jail', 'jam', 'january', 'jar', 'jaw', 'jazz', 'jealous', 'jeans', 'jelly',
  'jet', 'jewel', 'job', 'join', 'joint', 'joke', 'jolly', 'journey', 'joy', 'judge',
  'juice', 'july', 'jump', 'june', 'jungle', 'junior', 'just',
  // K
  'keen', 'keep', 'key', 'kick', 'kid', 'kill', 'kind', 'king', 'kingdom', 'kiss',
  'kitchen', 'kite', 'knee', 'knife', 'knight', 'knock', 'know', 'knowledge',
  // L
  'lab', 'label', 'labor', 'ladder', 'lady', 'lake', 'lamp', 'land', 'language', 'lantern',
  'lap', 'large', 'laser', 'last', 'late', 'laugh', 'launch', 'law', 'lawn', 'layer',
  'lazy', 'lead', 'leader', 'leaf', 'league', 'lean', 'learn', 'leather', 'leave', 'lecture',
  'left', 'leg', 'legal', 'lemon', 'lend', 'length', 'lens', 'lesson', 'let', 'letter',
  'level', 'library', 'license', 'lid', 'lie', 'life', 'lift', 'light', 'like', 'likely',
  'limb', 'limit', 'line', 'link', 'lion', 'lip', 'liquid', 'list', 'listen', 'little',
  'live', 'load', 'loan', 'local', 'lock', 'log', 'logic', 'lonely', 'long', 'look',
  'loose', 'lord', 'lose', 'loss', 'lost', 'lot', 'loud', 'love', 'low', 'loyal',
  'luck', 'luggage', 'lunch',
  // M
  'machine', 'mad', 'magic', 'magnet', 'mail', 'main', 'major', 'make', 'male', 'mall',
  'man', 'manage', 'manner', 'many', 'map', 'march', 'margin', 'marine', 'mark', 'market',
  'marry', 'marvel', 'mask', 'mass', 'master', 'match', 'mate', 'math', 'matter', 'may',
  'maybe', 'mayor', 'meal', 'mean', 'measure', 'meat', 'media', 'medical', 'meet', 'melody',
  'melt', 'member', 'memory', 'mental', 'mention', 'menu', 'mercy', 'mere', 'merit', 'merry',
  'message', 'metal', 'meter', 'method', 'middle', 'might', 'mild', 'mile', 'milk', 'mill',
  'mind', 'mine', 'minor', 'minute', 'mirror', 'miss', 'mist', 'mistake', 'mix', 'mobile',
  'mode', 'model', 'modern', 'modest', 'mom', 'moment', 'money', 'monkey', 'month', 'mood',
  'moon', 'moral', 'more', 'morning', 'most', 'mother', 'motion', 'motor', 'mountain', 'mouse',
  'mouth', 'move', 'movie', 'much', 'mud', 'multiple', 'music', 'must', 'mutual', 'my',
  // N
  'nail', 'name', 'nap', 'narrow', 'nation', 'native', 'natural', 'nature', 'navy', 'near',
  'neat', 'neck', 'need', 'needle', 'neglect', 'neighbor', 'neither', 'nephew', 'nerve', 'nest',
  'net', 'network', 'neutral', 'never', 'new', 'news', 'next', 'nice', 'night', 'nine',
  'noble', 'nod', 'noise', 'none', 'noon', 'nor', 'normal', 'north', 'nose', 'not',
  'note', 'nothing', 'notice', 'notion', 'novel', 'now', 'nuclear', 'number', 'nurse', 'nut',
  // O
  'oak', 'oasis', 'obey', 'object', 'oblige', 'observe', 'obtain', 'obvious', 'occasion', 'occupy',
  'ocean', 'october', 'odd', 'of', 'off', 'offer', 'office', 'officer', 'often', 'oil',
  'old', 'olive', 'on', 'once', 'one', 'onion', 'only', 'onto', 'open', 'opera',
  'opinion', 'oppose', 'option', 'or', 'orange', 'orbit', 'order', 'ordinary', 'organ', 'origin',
  'other', 'ought', 'our', 'out', 'outer', 'outline', 'output', 'outside', 'oven', 'over',
  'owe', 'owl', 'own', 'owner', 'ox',
  // P
  'pace', 'pack', 'package', 'page', 'pain', 'paint', 'pair', 'palace', 'pale', 'pan',
  'panel', 'panic', 'paper', 'parade', 'parent', 'park', 'part', 'party', 'pass', 'past',
  'paste', 'path', 'patience', 'patient', 'pattern', 'pause', 'pay', 'peace', 'peach', 'peak',
  'peanut', 'pear', 'pearl', 'peasant', 'pen', 'pencil', 'people', 'pepper', 'perfect', 'perform',
  'perhaps', 'period', 'permit', 'person', 'pet', 'phase', 'phone', 'photo', 'phrase', 'piano',
  'pick', 'picnic', 'picture', 'piece', 'pig', 'pigeon', 'pile', 'pilot', 'pin', 'pink',
  'pint', 'pioneer', 'pipe', 'pitch', 'pity', 'place', 'plain', 'plan', 'plane', 'planet',
  'plant', 'plastic', 'plate', 'platform', 'play', 'pleasant', 'please', 'plenty', 'plot', 'plug',
  'plunge', 'plus', 'pocket', 'poem', 'poet', 'point', 'poison', 'polar', 'police', 'policy',
  'polish', 'polite', 'pond', 'pool', 'poor', 'pop', 'popular', 'pork', 'port', 'pose',
  'position', 'possible', 'post', 'pot', 'potato', 'pound', 'pour', 'powder', 'power', 'praise',
  'pray', 'precious', 'prefer', 'prepare', 'present', 'press', 'pretty', 'prevent', 'price', 'pride',
  'priest', 'primary', 'prime', 'prince', 'print', 'prior', 'prison', 'private', 'prize', 'probably',
  'problem', 'proceed', 'process', 'produce', 'product', 'profile', 'profit', 'program', 'project', 'promise',
  'prompt', 'proof', 'proper', 'property', 'propose', 'protect', 'proud', 'prove', 'provide', 'public',
  'publish', 'pull', 'pulse', 'pump', 'punch', 'punish', 'pupil', 'purchase', 'pure', 'purple',
  'purpose', 'push', 'put',
  // Q
  'quality', 'quarter', 'queen', 'question', 'quick', 'quiet', 'quilt', 'quit', 'quite', 'quiz',
  'quota', 'quote',
  // R
  'rabbit', 'race', 'radio', 'rail', 'rain', 'raise', 'rally', 'random', 'range', 'rank',
  'rapid', 'rare', 'rate', 'rather', 'raw', 'reach', 'react', 'read', 'ready', 'real',
  'realize', 'reason', 'rebel', 'recall', 'receive', 'recent', 'recipe', 'recognize', 'record', 'recover',
  'red', 'reduce', 'refer', 'reflect', 'reform', 'refuse', 'regard', 'region', 'regret', 'regular',
  'reject', 'relate', 'relax', 'release', 'relevant', 'relief', 'rely', 'remain', 'remark', 'remember',
  'remind', 'remote', 'remove', 'rent', 'repair', 'repeat', 'replace', 'reply', 'report', 'represent',
  'republic', 'request', 'rescue', 'research', 'resist', 'resolve', 'resource', 'respect', 'respond', 'rest',
  'result', 'retire', 'return', 'reveal', 'review', 'reward', 'rice', 'rich', 'ride', 'right',
  'rigid', 'ring', 'ripe', 'rise', 'risk', 'river', 'road', 'roar', 'roast', 'robot',
  'rock', 'rocket', 'role', 'roll', 'romantic', 'roof', 'room', 'root', 'rope', 'rose',
  'rough', 'round', 'route', 'royal', 'rub', 'rude', 'rug', 'rule', 'run', 'rural',
  'rush', 'rust',
  // S
  'sad', 'safe', 'sail', 'salad', 'sale', 'salt', 'same', 'sample', 'sand', 'satellite',
  'satisfy', 'sauce', 'save', 'say', 'scale', 'scan', 'scarce', 'scare', 'scene', 'schedule',
  'scheme', 'school', 'science', 'scissors', 'score', 'scout', 'scrap', 'scratch', 'scream', 'screen',
  'screw', 'script', 'sea', 'seal', 'search', 'season', 'seat', 'second', 'secret', 'section',
  'secure', 'see', 'seed', 'seek', 'seem', 'select', 'self', 'sell', 'send', 'senior',
  'sense', 'sentence', 'separate', 'series', 'serious', 'serve', 'session', 'set', 'settle', 'seven',
  'several', 'severe', 'shade', 'shadow', 'shake', 'shall', 'shame', 'shape', 'share', 'sharp',
  'she', 'sheep', 'sheet', 'shelf', 'shell', 'shelter', 'shield', 'shift', 'shine', 'ship',
  'shirt', 'shock', 'shoe', 'shoot', 'shop', 'shore', 'short', 'should', 'shoulder', 'shout',
  'show', 'shower', 'shut', 'sick', 'side', 'sight', 'sign', 'signal', 'silent', 'silk',
  'silly', 'silver', 'similar', 'simple', 'since', 'sing', 'single', 'sink', 'sir', 'sister',
  'sit', 'site', 'situate', 'six', 'size', 'skill', 'skin', 'skirt', 'sky', 'slave',
  'sleep', 'slice', 'slide', 'slight', 'slim', 'slip', 'slope', 'slow', 'small', 'smart',
  'smell', 'smile', 'smoke', 'smooth', 'snake', 'snow', 'so', 'soap', 'soccer', 'social',
  'society', 'sock', 'soft', 'soil', 'solar', 'soldier', 'solid', 'solve', 'some', 'son',
  'song', 'soon', 'sorry', 'sort', 'soul', 'sound', 'soup', 'source', 'south', 'space',
  'spare', 'speak', 'special', 'speech', 'speed', 'spell', 'spend', 'sphere', 'spill', 'spin',
  'spirit', 'split', 'spoil', 'spoke', 'sport', 'spot', 'spray', 'spread', 'spring', 'square',
  'stable', 'staff', 'stage', 'stair', 'stamp', 'stand', 'star', 'start', 'state', 'station',
  'stay', 'steady', 'steak', 'steal', 'steam', 'steel', 'steep', 'steer', 'stem', 'step',
  'stick', 'still', 'sting', 'stir', 'stock', 'stomach', 'stone', 'stop', 'store', 'storm',
  'story', 'stove', 'straight', 'strange', 'stream', 'street', 'stress', 'stretch', 'strict', 'strike',
  'string', 'strip', 'stroke', 'strong', 'structure', 'struggle', 'student', 'studio', 'study', 'stuff',
  'stupid', 'style', 'subject', 'submit', 'subtle', 'suburb', 'succeed', 'such', 'sudden', 'suffer',
  'sugar', 'suggest', 'suit', 'summer', 'sun', 'super', 'supply', 'support', 'suppose', 'sure',
  'surface', 'surprise', 'surround', 'survey', 'survive', 'suspect', 'swallow', 'swear', 'sweat', 'sweep',
  'sweet', 'swim', 'swing', 'switch', 'symbol', 'system',
  // T
  'table', 'tackle', 'tail', 'take', 'tale', 'talent', 'talk', 'tall', 'tank', 'tape',
  'target', 'task', 'taste', 'tax', 'tea', 'teach', 'team', 'tear', 'technical', 'tell',
  'temper', 'temple', 'ten', 'tend', 'tennis', 'tent', 'term', 'terrible', 'test', 'text',
  'than', 'thank', 'that', 'the', 'their', 'them', 'theme', 'then', 'theory', 'there',
  'these', 'they', 'thick', 'thin', 'thing', 'think', 'third', 'thirty', 'this', 'thorough',
  'those', 'though', 'thought', 'thousand', 'thread', 'threat', 'three', 'throat', 'through', 'throw',
  'thumb', 'thunder', 'ticket', 'tide', 'tie', 'tiger', 'tight', 'tile', 'till', 'time',
  'tin', 'tiny', 'tip', 'tire', 'tissue', 'title', 'to', 'toast', 'today', 'toe',
  'together', 'toilet', 'token', 'told', 'tomato', 'tomorrow', 'tone', 'tongue', 'tonight', 'too',
  'tool', 'tooth', 'top', 'topic', 'total', 'touch', 'tough', 'tour', 'toward', 'towel',
  'tower', 'town', 'toy', 'trace', 'track', 'trade', 'tradition', 'traffic', 'train', 'transfer',
  'trap', 'travel', 'tray', 'treat', 'tree', 'trend', 'trial', 'tribe', 'trick', 'trip',
  'troop', 'trouble', 'truck', 'true', 'trust', 'truth', 'try', 'tube', 'tulip', 'tune',
  'tunnel', 'turn', 'turtle', 'twelve', 'twenty', 'twice', 'twin', 'two', 'type', 'typical',
  // U
  'ugly', 'umbrella', 'unable', 'uncle', 'under', 'understand', 'unfair', 'unhappy', 'uniform', 'union',
  'unique', 'unit', 'unite', 'unity', 'universal', 'unknown', 'unless', 'until', 'up', 'upon',
  'upper', 'upset', 'urban', 'urge', 'us', 'use', 'used', 'useful', 'usual', 'utility',
  // V
  'vacation', 'vague', 'valid', 'valley', 'valuable', 'value', 'van', 'variety', 'various', 'vast',
  'vegetable', 'vehicle', 'venture', 'verb', 'verify', 'version', 'very', 'vessel', 'veteran', 'via',
  'victim', 'victory', 'video', 'view', 'village', 'violin', 'virtual', 'virus', 'visible', 'vision',
  'visit', 'visual', 'voice', 'volcano', 'volume', 'vote',
  // W
  'wage', 'wait', 'wake', 'walk', 'wall', 'wander', 'want', 'war', 'warm', 'warn',
  'wash', 'waste', 'watch', 'water', 'wave', 'way', 'we', 'weak', 'wealth', 'weapon',
  'wear', 'weather', 'web', 'wedding', 'week', 'weep', 'weigh', 'weird', 'welcome', 'well',
  'west', 'wet', 'whale', 'what', 'wheat', 'wheel', 'when', 'where', 'which', 'while',
  'whisper', 'white', 'who', 'whole', 'why', 'wide', 'wife', 'wild', 'will', 'win',
  'wind', 'window', 'wine', 'wing', 'winner', 'winter', 'wipe', 'wire', 'wise', 'wish',
  'with', 'within', 'without', 'witness', 'wolf', 'woman', 'wonder', 'wood', 'wool', 'word',
  'work', 'world', 'worry', 'worth', 'would', 'wound', 'wrap', 'write', 'writer', 'wrong',
  // X
  'xenon', 'xray', 'xylem', 'xerox',
  // Y
  'yard', 'year', 'yeast', 'yellow', 'yes', 'yesterday', 'yet', 'yield', 'you', 'young',
  'your', 'youth',
  // Z
  'zebra', 'zero', 'zone', 'zoo',
];

// Only 3-to-8-letter words are playable; anything else in the list above is dropped here
// so hints and validation can never disagree.
export const WORDS = WORD_LIST.filter((word) => word.length >= 3 && word.length <= 8);

export const WORD_SET = new Set(WORDS);

/** True when `word` is a real playable word (in the list, 3 to 8 letters). */
export function isWord(word) {
  return word.length >= 3 && word.length <= 8 && WORD_SET.has(word);
}

/** All list words starting with `letter`, in list order. */
export function wordsStartingWith(letter) {
  const lower = letter.toLowerCase();
  return WORDS.filter((word) => word.startsWith(lower));
}

/** A random list word starting with `letter` (or any word when none), using `pick`. */
export function randomWordStartingWith(letter, pick) {
  const options = wordsStartingWith(letter);
  if (options.length === 0) return WORDS[pick(WORDS.length)];
  return options[pick(options.length)];
}
